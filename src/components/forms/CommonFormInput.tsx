"use client";
import { getErrorMessageByPropertyName } from "@/util/schema-validator";
import { Input } from "antd";
import { useFormContext, Controller } from "react-hook-form";
interface IInput {
  name: string;
  type?: string;
  size?: "large" | "small";
  value?: string | string[] | undefined;
  id?: string;
  placeholder?: string;
  validation?: object;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  cl?: any;
  trigger?: (name: string) => void;
}

const CommonFormInput = ({
  name,
  type,
  size = "large",
  value,
  id = name,
  placeholder,
  validation,
  label,
  required,
  disabled = false,
  cl,
  trigger,
  ...rest
}: IInput) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const errorMessage = getErrorMessageByPropertyName(errors, name);
 

  return (
    <>
      <div className={`checkout_form_group`}>
        {label && (
          <label htmlFor="fName">{label}
           {/* <span>*</span> */}
           </label>
        )}
        <Controller
          control={control}
          name={name}
          defaultValue={value || ""}
          render={({ field }) => (
            <input
              id={name} // Add id here
              autoFocus
              disabled={disabled}
              autoComplete="off"
              type={type}

              placeholder={placeholder}
              {...field}
              value={value ? value : field.value}
              {...rest}
              onChange={(e) => {
                field.onChange(e);
                if (trigger) {
                  trigger(name);
                }
              }}
            />
          )}
        />
      </div>
      {/* <small style={{ color: "red" }}>{errorMessage}</small> */}
    </>
  );
};

export default CommonFormInput;
