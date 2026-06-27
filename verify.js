var ok = 0, fail = 0;
var required = [
  'index.html', 'css/style.css', 'js/data.js', 'js/app.js',
  'assets/.gitkeep', 'content/.gitkeep'
];
var fs = require('fs');
required.forEach(function(f) {
  if (fs.existsSync(f)) { ok++; console.log('  [OK] ' + f); }
  else { fail++; console.log('  [FAIL] ' + f); }
});
console.log(ok + '/' + (ok+fail) + ' files present');
process.exit(fail > 0 ? 1 : 0);
