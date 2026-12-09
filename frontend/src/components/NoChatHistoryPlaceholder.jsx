import { MessageCircleIcon } from "lucide-react";

function NoChatHistoryPlaceholder({ name }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6">
      <div className="size-16 bg-gradient-to-br from-cyan-500/20 to-cyan-400/10 rounded-full flex items-center justify-center mb-5">
        <MessageCircleIcon className="size-8 text-cyan-400" />
      </div>
      <h3 className="text-lg font-medium text-slate-200 mb-3">
        Start your conversation with {name}
      </h3>
      <p className="text-slate-400 text-sm max-w-md">
        No messages here yet. Send a quick hello below to get things started.
      </p>
    </div>
  );
}

export default NoChatHistoryPlaceholder;
