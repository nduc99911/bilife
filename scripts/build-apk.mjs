import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const ANDROID_DIR = path.join(ROOT, 'android');
const RELEASE_DIR = path.join(ROOT, 'release');
const HOME = os.homedir();

const isDebug = process.argv.includes('--debug');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const VERSION = pkg.version || '6.0.0';

function findExistingDir(candidates) {
  for (const raw of candidates) {
    if (!raw) continue;
    if (fs.existsSync(raw) && fs.statSync(raw).isDirectory()) {
      return raw;
    }
  }
  return null;
}

function findJdkHome() {
  const direct = findExistingDir([
    process.env.JAVA_HOME,
    path.join(HOME, 'AndroidToolchain', 'jdk'),
    'C:\\Program Files\\Android\\Android Studio\\jbr',
  ]);
  if (direct && fs.existsSync(path.join(direct, 'bin', 'java.exe'))) {
    return direct;
  }

  // Scan nested jdk-* folders inside AndroidToolchain or standard dirs
  const scanRoots = [
    path.join(HOME, 'AndroidToolchain'),
    'C:\\Program Files\\Eclipse Adoptium',
    'C:\\Program Files\\Java',
    'C:\\Program Files\\Microsoft',
  ];
  for (const r of scanRoots) {
    if (!fs.existsSync(r)) continue;
    for (const entry of fs.readdirSync(r)) {
      const candidate = path.join(r, entry);
      if (fs.existsSync(path.join(candidate, 'bin', 'java.exe'))) {
        return candidate;
      }
    }
  }
  return null;
}

function findAndroidSdk() {
  return findExistingDir([
    process.env.ANDROID_HOME,
    process.env.ANDROID_SDK_ROOT,
    path.join(HOME, 'AndroidToolchain', 'android-sdk'),
    path.join(process.env.LOCALAPPDATA || '', 'Android', 'Sdk'),
    'C:\\Android\\Sdk',
  ]);
}

function run(cmd, cwd, env) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { cwd, env, stdio: 'inherit' });
}

function ensureReleaseKeystore(javaHome) {
  fs.mkdirSync(RELEASE_DIR, { recursive: true });
  // Keep primary keystore in pure-ASCII path so Windows Java keytool/Gradle never hits Unicode path errors
  const asciiKeysDir = path.join(HOME, 'AndroidToolchain', 'keys');
  fs.mkdirSync(asciiKeysDir, { recursive: true });
  const ksPath = path.join(asciiKeysDir, 'bilife-release.jks');
  const backupKsPath = path.join(RELEASE_DIR, 'bilife-release.jks');
  const alias = 'bilife';
  const pass = process.env.BILIFE_KEYSTORE_PASS || 'BiLifeVN2026!Release';

  if (!fs.existsSync(ksPath) && fs.existsSync(backupKsPath)) {
    fs.copyFileSync(backupKsPath, ksPath);
  }

  if (!fs.existsSync(ksPath)) {
    const keytool = path.join(javaHome, 'bin', process.platform === 'win32' ? 'keytool.exe' : 'keytool');
    console.log('\n> Generating Android release signing keystore (bilife-release.jks)...');
    execFileSync(
      keytool,
      [
        '-genkeypair',
        '-v',
        '-keystore',
        ksPath,
        '-storetype',
        'PKCS12',
        '-alias',
        alias,
        '-keyalg',
        'RSA',
        '-keysize',
        '2048',
        '-validity',
        '10000',
        '-storepass',
        pass,
        '-keypass',
        pass,
        '-dname',
        'CN=BiLife VN, OU=Mobile, O=KazeLAB, L=Hanoi, ST=Hanoi, C=VN',
      ],
      { stdio: 'inherit' },
    );
  }
  try {
    fs.copyFileSync(ksPath, backupKsPath);
  } catch {
    // Non-fatal backup copy
  }
  return { ksPath, alias, pass };
}

function main() {
  const javaHome = findJdkHome();
  const androidSdk = findAndroidSdk();

  if (!javaHome) {
    console.error('❌ Khong tim thay JDK 21 (JAVA_HOME). Hay cai JDK 21 vao C:\\Users\\<user>\\AndroidToolchain\\jdk.');
    process.exit(1);
  }
  if (!androidSdk) {
    console.error('❌ Khong tim thay Android SDK (ANDROID_HOME).');
    process.exit(1);
  }

  console.log(`✅ JAVA_HOME   = ${javaHome}`);
  console.log(`✅ ANDROID_SDK = ${androidSdk}`);

  const env = {
    ...process.env,
    JAVA_HOME: javaHome,
    ANDROID_HOME: androidSdk,
    ANDROID_SDK_ROOT: androidSdk,
    PATH: `${path.join(javaHome, 'bin')}${path.delimiter}${path.join(androidSdk, 'platform-tools')}${path.delimiter}${process.env.PATH || ''}`,
  };

  // 1. Build web bundle
  run('npm run build', ROOT, env);

  // 2. Refresh icons & splash assets if Python Pillow is present
  try {
    run('python scripts/generate-mobile-assets.py', ROOT, env);
  } catch {
    console.log('ℹ️ Bo qua sinh anh icon tu dong (khong co Python Pillow).');
  }

  // 3. Sync dist/ into Capacitor Android project
  run('npx cap sync android', ROOT, env);

  // 4. Write android/local.properties
  const escapedSdk = androidSdk.replace(/\\/g, '\\\\').replace(/:/g, '\\:');
  fs.writeFileSync(path.join(ANDROID_DIR, 'local.properties'), `sdk.dir=${escapedSdk}\n`, 'utf8');

  // On Windows, if workspace path has non-ASCII Vietnamese accents (e.g. "dự án"), AAPT2/Gradle can fail.
  // Use a zero-copy NTFS directory junction under pure-ASCII AndroidToolchain\bilife-link!
  let gradleAndroidDir = ANDROID_DIR;
  if (process.platform === 'win32' && /[^\x00-\x7F]/.test(ANDROID_DIR)) {
    const linkRoot = path.join(HOME, 'AndroidToolchain', 'bilife-link');
    try {
      if (fs.existsSync(linkRoot)) {
        execSync(`cmd /c rmdir "${linkRoot}"`, { stdio: 'ignore' });
      }
      execSync(`cmd /c mklink /J "${linkRoot}" "${ROOT}"`, { stdio: 'ignore' });
      if (fs.existsSync(path.join(linkRoot, 'android', 'gradlew.bat'))) {
        gradleAndroidDir = path.join(linkRoot, 'android');
        console.log(`✅ Using pure-ASCII NTFS junction for Gradle/AAPT2: ${gradleAndroidDir}`);
      }
    } catch {
      gradleAndroidDir = ANDROID_DIR;
    }
  }

  // 5. Compile APK via Gradle Wrapper
  const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
  fs.mkdirSync(RELEASE_DIR, { recursive: true });

  if (isDebug) {
    run(`${gradlew} assembleDebug --no-daemon`, gradleAndroidDir, env);
    const srcApk = path.join(ANDROID_DIR, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
    const dstApk = path.join(RELEASE_DIR, `BiLife-VN-v${VERSION}-debug.apk`);
    fs.copyFileSync(srcApk, dstApk);
    const mb = (fs.statSync(dstApk).size / (1024 * 1024)).toFixed(2);
    console.log(`\n🎉 BUILD DEBUG APK THANH CONG: ${dstApk} (${mb} MB)`);
    return;
  }

  const ks = ensureReleaseKeystore(javaHome);
  const releaseEnv = {
    ...env,
    BILIFE_KEYSTORE_PATH: ks.ksPath,
    BILIFE_KEYSTORE_PASS: ks.pass,
    BILIFE_KEY_ALIAS: ks.alias,
    BILIFE_KEY_PASS: ks.pass,
  };

  run(`${gradlew} assembleRelease --no-daemon`, gradleAndroidDir, releaseEnv);

  const srcApk = path.join(ANDROID_DIR, 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk');
  const dstApk = path.join(RELEASE_DIR, `BiLife-VN-v${VERSION}.apk`);
  fs.copyFileSync(srcApk, dstApk);
  const mb = (fs.statSync(dstApk).size / (1024 * 1024)).toFixed(2);
  console.log(`\n🎉 BUILD SIGNED RELEASE APK THANH CONG: ${dstApk} (${mb} MB)`);
}

main();
