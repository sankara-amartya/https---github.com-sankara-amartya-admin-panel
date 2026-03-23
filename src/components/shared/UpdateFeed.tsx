import React, { useState } from "react";
import { Send, Clock } from "lucide-react";
import { formatDate, formatTime } from "../../utils/formatters";
import type { Update } from "../../app-types";

interface UpdateFeedProps {
  updates: Update[];
  onPost: (message: string) => Promise<void>;
  placeholder?: string;
}

const UpdateFeed: React.FC<UpdateFeedProps> = ({ updates, onPost, placeholder = "Post a new update..." }) => {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    try {
      await onPost(message);
      setMessage("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex space-x-2 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-3xl border border-gray-100 dark:border-gray-700">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none focus:ring-0 resize-none text-sm dark:text-white font-medium"
          rows={1}
        />
        <button
          type="submit"
          disabled={isSubmitting || !message.trim()}
          className="p-3 bg-primary-600 text-white rounded-2xl hover:bg-primary-700 disabled:opacity-50 transition-all shadow-lg shadow-primary-500/20 active:scale-95"
        >
          <Send size={18} />
        </button>
      </form>

      <div className="relative pl-8 border-l-2 border-dashed border-gray-100 dark:border-gray-800 space-y-8">
        {updates.map((update) => (
          <div key={update.id} className="relative group">
            <div className="absolute -left-[41px] p-2 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl text-primary-500 shadow-sm group-hover:border-primary-500/30 transition-colors">
              <Clock size={16} />
            </div>
            <div className="bg-white dark:bg-gray-800/40 p-5 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{formatDate(update.postedAt)} at {formatTime(update.postedAt)}</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">{update.message}</p>
            </div>
          </div>
        ))}

        {updates.length === 0 && (
          <div className="text-center py-12 text-gray-400 italic text-sm font-medium">
            No updates in the timeline.
          </div>
        )}
      </div>
    </div>
  );
};

export default UpdateFeed;
