// src/components/form/AssetPostForm.tsx
import Card from "@/components/common/Card";
import Input from "@/components/common/Input";
import SectionTitle from "@/components/common/SectionTitle";
import Textarea from "@/components/common/Textarea";
import FormField from "@/components/form/FormField";

export interface AssetPostInfoValues {
  title: string;
  content: string;
}

interface AssetPostFormProps {
  values: AssetPostInfoValues;
  onChange: (values: AssetPostInfoValues) => void;
}

// 에셋 게시글 정보(제목, 내용) 입력 폼
export default function AssetPostForm({ values, onChange }: AssetPostFormProps) {
  return (
    <Card>
      <SectionTitle size="md">게시글 정보</SectionTitle>

      <FormField label="게시글 제목" className="mt-4">
        <Input
          variant="outline"
          value={values.title}
          maxLength={100}
          onChange={(event) => onChange({ ...values, title: event.target.value })}
        />
      </FormField>

      <FormField label="본문쓰기" className="mt-4">
        <Textarea
          rows={5}
          value={values.content}
          maxLength={2000}
          onChange={(event) => onChange({ ...values, content: event.target.value })}
        />
      </FormField>
    </Card>
  );
}
