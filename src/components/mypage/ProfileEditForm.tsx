// src/components/mypage/ProfileEditForm.tsx
import { useState } from "react";
import Field from "@/components/common/Field";
import EditForm from "@/components/mypage/EditForm";
import type { ProfileFormValues } from "@/types/user";

interface ProfileEditFormProps {
  defaultValues: ProfileFormValues;
  onSubmit: (values: ProfileFormValues) => void;
}

const BIO_MAX_LENGTH = 100;

// 프로필(이름, 한줄소개) 수정 폼 컴포넌트
export default function ProfileEditForm({ defaultValues, onSubmit }: ProfileEditFormProps) {
  const [values, setValues] = useState(defaultValues);
  const canSubmit = values.name.trim().length > 0;

  // 필드별 입력값 변경
  const handleChange = (field: keyof ProfileFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <EditForm
      label="기본 정보 수정"
      canSubmit={canSubmit}
      onSubmit={() => onSubmit({ name: values.name.trim(), bio: values.bio.trim() })}
    >
      <Field
        label="이름"
        value={values.name}
        onChange={(event) => handleChange("name", event.target.value)}
        autoComplete="name"
        autoFocus
        required
      />
      <Field
        label="한줄소개"
        value={values.bio}
        onChange={(event) => handleChange("bio", event.target.value)}
        autoComplete="off"
        maxLength={BIO_MAX_LENGTH}
      />
    </EditForm>
  );
}