// Kept free of Electron, so it can be tested on any CI runner.
function releaseName(version, commit) {
  return commit ? `${version}+${String(commit).slice(0, 7)}` : version;
}
module.exports = { releaseName };
