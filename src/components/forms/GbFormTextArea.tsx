"use client";
import { getErrorMessageByPropertyName } from "@/util/schema-validator";
import { Input } from "antd";
import { Controller, useFormContext } from "react-hook-form";

type TextAreaProps = {
  name: string;
  label?: string;
  rows?: number;
  value?: string;
  placeholder?: string;
  required?: boolean;
  cl?: any;
  size?: any;
};

const CommonFormTextArea = ({
  name,
  label,
  rows,
  value,
  placeholder,
  required,
  cl,
  size="large"
}: TextAreaProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const errorMessage = getErrorMessageByPropertyName(errors, name);
  return (
    <div>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className={`checkout_form_group`}>
            <label htmlFor="message">{label}</label>
          <Input.TextArea
            rows={rows}
            placeholder={placeholder}
            {...field}
            defaultValue={value}
          />
          </div>
        )}
      />
      {/* <small style={{ color: "red" }}>{errorMessage}</small> */}
    </div>
  );
};

export default CommonFormTextArea;
