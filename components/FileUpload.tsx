import {Upload} from "lucide-react";

export function FileUpload({ fileType, onFileUpload }: { fileType: "accountStatement" | "salarySlip" | "aof"; onFileUpload: (file: File, fileType: string) => void }) {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileUpload(e.target.files[0], fileType);
        }
    };

    return (
        <div className="w-64 h-64 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer">
            <input type="file" className="hidden" onChange={handleFileChange} id={`fileInput-${fileType}`} />
            <label htmlFor={`fileInput-${fileType}`} className="cursor-pointer flex flex-col items-center">
                <Upload className="w-12 h-12 text-gray-400 mb-2" />
                <p className="text-sm text-gray-500 text-center">Drag your file here or click to select</p>
            </label>
        </div>
    );
}