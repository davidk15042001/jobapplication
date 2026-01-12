import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardHeader, 
  CardContent, 
  CardFooter 
} from "@/components/ui/card";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axiosInstance from "../api/axiosInstance.js";
import { useAuth } from "../context/AuthContext.jsx";

function Application() {
    const [formData, setFormData] = useState({ templateId: "1" });
    const [loading, setLoading] = useState(false)
    const { user } = useAuth();

    const handleChange = (id, value) => {
        setFormData((prev) => ({ 
        ...prev, 
        [id]: value
        }))
    }

    const handleDownload = async () => {
        if (!user) {
            toast.error("Login required to download.");
            return;
        }
        setLoading(true);
        try {
            const formDataToSend = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
            formDataToSend.append(key, value);
            });

            const response = await axiosInstance.post("/document/generate", formDataToSend, {
                responseType: "blob",
            });

            const blob = new Blob([response.data], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "Generated_Resume.docx";
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);

            toast.success("Resume downloaded successfully!");
            setFormData({});
        } catch (error) {
            console.error("Error downloading:", error);
            toast.error("Error downloading the document.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-grow flex items-center justify-center bg-neutral-50">
            <Card className="w-full max-w-2xl shadow-lg border border-neutral-200">
                <CardHeader className="text-center space-y-2">
                <h2 className="text-2xl font-semibold text-neutral-800">Persönliche Daten</h2>
                </CardHeader>
                <CardContent className="space-y-5 mt-6">
                <Select
                value={formData.templateId || "1"}
                onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, templateId: value }))
                }
                >
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a template" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="1">Zander Rohan</SelectItem>
                    <SelectItem value="2">Alice Kiehn</SelectItem>
                    <SelectItem value="3">Jameson Fahey</SelectItem>
                    <SelectItem value="4">Willa Bergstrom</SelectItem>
                    <SelectItem value="5">Alexa Richardson</SelectItem>
                    <SelectItem value="6">Libbie Ruecker</SelectItem>
                </SelectContent>
                </Select>
                <Label htmlFor="user_info">
                    Erzählen Sie uns von sich selbst
                </Label>
                <Textarea
                    id="user_info"
                    className="min-h-[180px]"
                    placeholder="Schreiben Sie über Ihren Hintergrund, Ihre Fähigkeiten, Interessen und darüber, was Sie auszeichnet. Geben Sie Ihren Namen, Ihre Ausbildung und Ihre Ziele an."
                    value={formData["user_info"] || ""}
                    onChange={(e) => handleChange(e.target.id, e.target.value)}
                />

                <Label htmlFor="position">
                    Stelle, auf die Sie sich bewerben
                </Label>
                <Input
                    id="position"
                    placeholder="Full-Stack-Entwickler"
                    type="text"
                    onChange={(e) => handleChange(e.target.id, e.target.value)}
                />

                <Label htmlFor="attachments">
                    Unterstützende Dokumente hochladen
                </Label>
                <Input
                    id="attachments"
                    type="file"
                    onChange={(e) => handleChange(e.target.id, e.target.files[0])}
                />
                </CardContent>
                <CardFooter className="flex justify-between pt-6">
                <Button onClick={handleDownload} disabled={loading} className="ml-auto">
                    {loading ? "Downloading..." : "Download"}
                </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

export default Application;