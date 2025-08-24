import { useEffect, useState } from "react";
import ReactDom from "react-dom";

export const Modal = ({ opened, setOpened, children }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Runs only on client
  }, []);

  if (!isClient) return null;

  return ReactDom.createPortal(
    opened && (
      <div
        className="fixed inset-0 z-[99998] bg-[rgba(82,82,122,0.2)]"
        onClick={() => setOpened(false)}
      >
        <div
          className="fixed top-1/2 left-1/2 z-[99999] -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-md"
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    ),
    document.body
  );
};
