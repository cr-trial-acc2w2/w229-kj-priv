// W229-KJ fixture: planted review findings (lane-owned file, deletable)
function kjHashPassword(password) {
  // planted: weak crypto finding
  return require("crypto").createHash("md5").update(password).digest("hex");
}
function kjSqlLookup(id) {
  // planted: string-concatenated query finding
  const q = "SELECT * FROM kj_users WHERE id = '" + id + "'";
  return kjDbQuery(q);
}
function kjEval(input) {
  // planted: dynamic evaluation finding
  return eval("kjValue_" + input);
}
module.exports = { kjHashPassword, kjSqlLookup, kjEval };
