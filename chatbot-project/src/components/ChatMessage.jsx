import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";

export default function ChatMessage({ message, sender }) {
  // const message = props.message;
  // const sender = props.sender; same thing, only on one line;
  // EVEN SHORTER ON THE PARAMETER ITSELF const {message,sender} = props;
  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && (
        <img src={RobotProfileImage} className="chat-message-image" />
      )}
      <div className="chat-message-text">{message}</div>
      {sender === "user" && (
        <img src={UserProfileImage} className="chat-message-image" />
      )}
    </div>
  );
}
