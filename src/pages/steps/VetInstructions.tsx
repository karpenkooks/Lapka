import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Image as ImageIcon, Camera, X, Check, Minus } from "lucide-react";
import { FlowLayout } from "@/components/layout/FlowLayout";
import { StepHeader } from "@/components/StepHeader";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useRecoveryFlow } from "@/context/RecoveryFlowContext";
import { extractFromText } from "@/data/planGenerator";

export default function VetInstructions() {
  const navigate = useNavigate();
  const { state, updateVetInstructions } = useRecoveryFlow();
  const [data, setData] = useState(state.vetInstructions);

  const preview = useMemo(
    () => (data.pastedText.trim() ? extractFromText(data.pastedText) : null),
    [data.pastedText],
  );

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    setData({ ...data, fileName: file.name });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateVetInstructions(data);
    navigate("/plan/owner-info");
  };

  return (
    <FlowLayout>
      <StepHeader
        step={3}
        title="Upload your veterinarian's instructions"
        subtitle="Photos, PDF, or paste the discharge notes directly — whatever's easiest."
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-3 gap-3">
          <label className="flex h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-deep-green/30 bg-white text-deep-green hover:bg-deep-green/5">
            <ImageIcon className="h-5 w-5" />
            <span className="text-xs font-semibold">Photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>
          <label className="flex h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-deep-green/30 bg-white text-deep-green hover:bg-deep-green/5">
            <FileText className="h-5 w-5" />
            <span className="text-xs font-semibold">PDF</span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>
          <label className="flex h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-deep-green/30 bg-white text-deep-green hover:bg-deep-green/5">
            <Camera className="h-5 w-5" />
            <span className="text-xs font-semibold">Camera</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>
        </div>

        {data.fileName && (
          <div className="flex items-center justify-between rounded-md border border-input bg-white px-4 py-3">
            <span className="truncate text-sm">{data.fileName}</span>
            <button
              type="button"
              onClick={() => setData({ ...data, fileName: "" })}
              className="text-muted-foreground hover:text-deep-green"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or paste text
          <span className="h-px flex-1 bg-border" />
        </div>

        <Textarea
          placeholder="Paste your discharge instructions here (medications, activity restrictions, follow-up date...)"
          className="min-h-[160px]"
          value={data.pastedText}
          onChange={(e) => setData({ ...data, pastedText: e.target.value })}
        />

        {preview && (
          <div className="rounded-lg border border-deep-green/15 bg-white p-5">
            <p className="eyebrow mb-3">AI extraction preview</p>
            <ul className="space-y-2.5">
              {preview.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5 text-sm">
                  {item.detected ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-vivid-green" />
                  ) : (
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  )}
                  <span className={item.detected ? "text-[#1E3320]" : "text-muted-foreground"}>
                    <span className="font-semibold">{item.label}</span>
                    {item.detected ? " — detected" : " — not detected"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button type="submit" size="lg" className="w-full">
          Continue
        </Button>
      </form>
    </FlowLayout>
  );
}
