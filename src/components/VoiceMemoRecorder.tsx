import React, { useState, useRef, memo } from 'react';
import { Mic, Square, Trash2, Play, Pause } from 'lucide-react';
import { useVoiceMemos } from '../hooks/useVoiceMemos';
import { Button } from './ui/Button';
interface VoiceMemoRecorderProps {
  contextId: string;
  contextType: 'venue' | 'show';
}
export function VoiceMemoRecorder({
  contextId,
  contextType
}: VoiceMemoRecorderProps) {
  const {
    isRecording,
    recordingTime,
    memos,
    startRecording,
    stopRecording,
    deleteMemo
  } = useVoiceMemos(contextId, contextType);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  const handlePlay = (memo: any) => {
    if (playingId === memo.id) {
      audioRef.current?.pause();
      setPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(memo.url);
      audio.onended = () => setPlayingId(null);
      audioRef.current = audio;
      audio.play();
      setPlayingId(memo.id);
    }
  };
  return <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
        <Mic className="w-4 h-4 mr-2" />
        Voice Notes
      </h3>

      {/* Recorder */}
      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-900 rounded-lg p-3 mb-4">
        <div className="flex items-center">
          {isRecording && <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse mr-3" />}
          <span className={`font-mono ${isRecording ? 'text-red-500 font-bold' : 'text-gray-500'}`}>
            {formatTime(recordingTime)}
          </span>
        </div>

        <Button size="sm" variant={isRecording ? 'destructive' : 'primary'} onClick={isRecording ? stopRecording : startRecording} className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
          {isRecording ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
        </Button>
      </div>

      {/* List */}
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {memos.length === 0 ? <p className="text-xs text-gray-400 text-center py-2">
            No voice notes yet
          </p> : memos.map(memo => <div key={memo.id} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg group">
              <div className="flex items-center flex-1 min-w-0">
                <button onClick={() => handlePlay(memo)} className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mr-3 flex-shrink-0">
                  {playingId === memo.id ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current ml-0.5" />}
                </button>
                <div className="truncate">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {memo.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(memo.timestamp).toLocaleDateString()} •{' '}
                    {formatTime(memo.duration)}
                  </p>
                </div>
              </div>
              <button onClick={() => deleteMemo(memo.id)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>)}
      </div>
    </div>;
}