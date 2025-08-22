import { useState } from "react";

type InputFieldProps = {
  label: string;
  type?: string;
  value?: string;
  onChange?: (val: string) => void;
  placeholder?: string;
  allowClear?: boolean;
  passwordToggle?: boolean;
  error?: string;  // validation error message
};

export default function InputField({
  label,
  type = "text",
  value = "",
  onChange,
  placeholder,
  allowClear,
  passwordToggle,
  error,
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && passwordToggle && showPassword ? "text" : type;

  return (
    <div className="w-80 flex flex-col gap-1">
      <label className="font-medium">{label}</label>
      <div className="relative">
        <input
          type={inputType}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full border rounded-md px-3 py-2 focus:outline-none
            ${error ? "border-red-500" : "border-gray-300"} `}
        />

        {/* Clear button */}
        {allowClear && value && (
          <button
            type="button"
            className="absolute right-10 top-2 text-gray-500"
            onClick={() => onChange?.("")}
          >
            ✖
          </button>
        )}

        {/* Password toggle */}
        {isPassword && passwordToggle && (
          <button
            type="button"
            className="absolute right-2 top-2 text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        )}
      </div>

      {/* Validation error */}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
