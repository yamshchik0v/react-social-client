import { type JSX } from 'react'
import { Input as HeroInput } from '@heroui/react'
import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from 'react-hook-form'
interface InputProps<T extends FieldValues> {
  name: Path<T>
  label: string
  placeholder?: string
  type?: string
  control: Control<T>
  required?: string | boolean
  endContent?: JSX.Element
}

export const Input = <T extends FieldValues>({
  name,
  label,
  placeholder,
  type,
  control,
  required,
  endContent,
}: InputProps<T>) => {
  const {
    field,
    fieldState: { invalid },
    formState: { errors },
  } = useController({
    name,
    control,
    rules: {
      required,
    },
  })
  return (
    <HeroInput
      id={name}
      label={label}
      placeholder={placeholder}
      type={type}
      value={field.value}
      name={field.name}
      isInvalid={invalid}
      onChange={field.onChange}
      onBlur={field.onBlur}
      errorMessage={`${errors[name]?.message ?? ''}`}
      endContent={endContent}
    />
  )
}
