import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const PasswordField = ({ id, hint, ...inputProps }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="field">
      <label htmlFor={id}>Password</label>
      <div className="password">
        <input
          id={id}
          className="input"
          type={visible ? "text" : "password"}
          aria-describedby={hint ? `${id}-hint` : undefined}
          required
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
      {hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
};

export default PasswordField;
