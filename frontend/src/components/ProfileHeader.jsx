import React, { useRef, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { LogOutIcon, Volume2Icon, VolumeXIcon } from "lucide-react";
const clickSound = new Audio("/sound/mouse-click.mp3");

export default function ProfileHeader() {
  const { authUser, logout, updateProfile } = useAuthStore();
  const { isSoundEnabled, toggleSound } = useChatStore();
  const [previewImg, setPreviewImg] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64Image = reader.result;
      setPreviewImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };
  const handleSoundToggle = () => {
    clickSound.currentTime = 0;
    clickSound.play().catch((err) => console.log("audio play failed", err));
    toggleSound();
  };
  return (
    <div className="p-6 border-b border-slate-700/50">
      <div className="flex items-center justify-between">
        {/* LEFT: AVATAR & USER INFO */}
        <div className="flex items-center gap-3">
          <div className="avatar online">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="size-14 rounded-full overflow-hidden relative group"
            >
              <img
                src={previewImg || authUser?.profilePic || "/avatar.png"}
                alt="Profile"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="text-white text-xs">Change</span>
              </div>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          <div>
            <h3 className="text-slate-200 font-medium text-base max-w-[180px] truncate">
              {authUser?.fullName}
            </h3>
            <p className="text-slate-400 text-xs">Online</p>
          </div>
        </div>

        {/* RIGHT: ACTION BUTTONS */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={logout}
            className="text-slate-400 hover:text-slate-200 transition-colors"
            title="Logout"
          >
            <LogOutIcon className="size-5" />
          </button>

          <button
            type="button"
            onClick={handleSoundToggle}
            className="text-slate-400 hover:text-slate-200 transition-colors"
            title="Toggle sound"
          >
            {isSoundEnabled ? (
              <Volume2Icon className="size-5" />
            ) : (
              <VolumeXIcon className="size-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
