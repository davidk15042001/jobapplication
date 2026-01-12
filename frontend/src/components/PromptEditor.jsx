import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import Loader from "@/components/Loader";
import { useState, useEffect, useCallback, useRef } from "react";

export default function PromptEditor({ prompt, onSave, loading, saving }) {
  const [content, setContent] = useState("");
  const [originalContent, setOriginalContent] = useState("");
  const textAreaRef = useRef(null);
  const lineNumberRef = useRef(null);

  useEffect(() => {
    if (prompt) {
      setContent(prompt.content);
      setOriginalContent(prompt.content);
    }
  }, [prompt]);

  const isUnchanged = content === originalContent;

  const handleSave = useCallback(() => {
    if (!isUnchanged) {
      onSave({ content });
    }
  }, [content, isUnchanged, onSave]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSave]);

  const handleScroll = () => {
    if (lineNumberRef.current && textAreaRef.current) {
      lineNumberRef.current.scrollTop = textAreaRef.current.scrollTop;
    }
  };

  const lineCount = content.split("\n").length;

  return (
    <Card className="w-full h-[650px] shadow-md rounded-2xl border bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          Edit Prompt {!isUnchanged && <span className="text-red-500">*</span>}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative flex gap-2 w-full h-[500px] rounded-lg overflow-hidden">

        {
          loading 
          ? (
            <div className="w-full flex items-center justify-center border rounded-xl">
              <Loader />
            </div>
          )
          : (
            <>
              <div
                ref={lineNumberRef}
                className="w-12 text-right rounded-xl text-gray-500 text-sm font-mono py-2 pr-2 overflow-hidden select-none border border-gray-300"
              >
                {Array.from({ length: lineCount }).map((_, i) => (
                  <div key={i} className="leading-relaxed">
                    {i + 1}
                  </div>
                ))}
              </div>
              <div className="flex-1 border border-gray-300 rounded-xl overflow-x-auto">
                <Textarea
                  ref={textAreaRef}
                  placeholder="Enter full prompt content..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onScroll={handleScroll}
                  wrap="off"
                  spellCheck="false"
                  className="w-full h-full font-mono text-[15px] leading-relaxed text-black
                  resize-none overflow-auto border-0 focus:ring-0 focus-visible:ring-0 focus:outline-none bg-transparent thin-scroll
                  whitespace-pre"
                />
              </div>
            </>
          )
        }

      </CardContent>

      <CardFooter className="flex-col flex justify-start items-end">
        <Button
          onClick={handleSave}
          disabled={loading || isUnchanged}
          className={`transition-all ${
            isUnchanged
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-black hover:bg-gray-800 text-white"
          }`}
        >
          {saving ? <Spinner /> : <span>Save</span>}
        </Button>
      </CardFooter>
    </Card>
  );
}
