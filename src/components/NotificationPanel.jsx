import SlidePanel from "./SlidePanel";

function NotificationPanel({ open, onClose }) {
  return (
    <SlidePanel
      open={open}
      onClose={onClose}
      title="Notifications"
    >
      <p className="text-sm text-gray-600">
        No new notifications.
      </p>
    </SlidePanel>
  );
}

export default NotificationPanel;
