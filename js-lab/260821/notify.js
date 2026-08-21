const notificationType = "follow";

switch(notificationType){
  case "like":
    console.log("회원님의 게시물을 좋아합니다");
    break;
  case "comment":
    console.log("회원님의 게시물에 댓글은 남겼습니다");
    break;
  case "follow":
    console.log("회원님을 팔로우하기 시작했습니다");
    break;
  default:
    console.log("새로운 알림이 있습니다.");
}