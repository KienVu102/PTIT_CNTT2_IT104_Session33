type NotificationProps = {
  message: string;
  show: boolean;
  onClose: () => void;
};

const Notification = ({ message, show, onClose }: NotificationProps) => {
  if (!show) return null;

  return (
    <div className="notification">
      <span>{message}</span>
      <button className="notification-close" onClick={onClose}>×</button>
    </div>
  );
};

export default Notification;