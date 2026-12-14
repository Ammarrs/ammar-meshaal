import { useState } from "react";

const EmailLink = ({children}) => {
  const [visited, setVisited] = useState(false);

  return (
    <a
      href="https://mail.google.com/mail/?view=cm&fs=1&to=ammarsmeshaal@gmail.com&su=Project%20Inquiry"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => setVisited(true)}
      className={`underline ${
        visited ? "text-accent" : "text-secondary"
      }`}
    >
      {children}
    </a>
  );
};

export default EmailLink;