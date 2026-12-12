// 琉璃热更新脚本 1.0：圆头像
// 桥接口：LiuLi.prefBool(key, def) / LiuLi.onAvatarLayout(fn)
// avatar: width / height / username / setCornerRadius(r) / restoreCorner()
LiuLi.onAvatarLayout(function (avatar) {
  if (!LiuLi.prefBool("SZLLRoundAvatar", true)) {
    avatar.restoreCorner();
    return;
  }
  var side = Math.min(avatar.width, avatar.height);
  if (side > 0) avatar.setCornerRadius(side / 2);
});
LiuLi.log("round avatar script " + LiuLi.scriptVersion + " loaded");
