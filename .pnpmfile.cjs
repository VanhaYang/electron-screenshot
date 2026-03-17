function readPackage(pkg, context) {
  // 修复 @nut-tree/nut-js 的 peer dependency 警告
  if (pkg.name === '@nut-tree/default-clipboard-provider' || 
      pkg.name === '@nut-tree/libnut') {
    if (pkg.peerDependencies && pkg.peerDependencies['@nut-tree/nut-js']) {
      // 更新 peer dependency 以接受 4.x 版本
      pkg.peerDependencies['@nut-tree/nut-js'] = '^3 || ^4';
    }
  }
  return pkg;
}

module.exports = {
  hooks: {
    readPackage
  }
};

