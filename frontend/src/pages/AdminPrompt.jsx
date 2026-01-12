import { useState, useEffect } from "react";
import { toast } from "sonner";
import PromptEditor from "@/components/PromptEditor";
import axiosInstance from "../api/axiosInstance.js";

export default function AdminPromptPage() {
  const [prompt, setPrompt] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    axiosInstance.get("/admin/prompt")
      .then((res) => { 
        setPrompt(res.data.prompt || "");
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching prompt:", err));
  }, []);

  const handleSave = async (data) => {
    try {
      console.log("data:", data)
      setSaving(true);
      const response = await axiosInstance.post("/admin/prompt", data);
      console.log("Prompt saved:", response.data);
      toast.success("Prompt saved successfully!");
      setPrompt({ content: data.content });
    } catch (error) {
      setSaving(false);
      console.error("Error saving prompt:", error);
      toast.error("Failed to save prompt. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-neutral-50 flex-grow p-5">
      <PromptEditor
        prompt={prompt}
        onSave={handleSave}
        loading={loading}
        saving={saving}
      />
    </div>
  );
}
