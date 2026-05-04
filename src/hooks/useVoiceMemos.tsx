import React, { useEffect, useState, useRef, memo } from 'react';
export interface VoiceMemo {
  id: string;
  blob: Blob;
  url: string;
  duration: number;
  timestamp: Date;
  venueId?: string;
  showId?: string;
  title: string;
}
export function useVoiceMemos(contextId?: string, contextType: 'venue' | 'show' = 'venue') {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [memos, setMemos] = useState<VoiceMemo[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  // Load memos from storage (mock)
  useEffect(() => {
    const savedMemos = localStorage.getItem(`voice_memos_${contextId}`);
    if (savedMemos) {
      // In a real app, we'd store blobs in IndexedDB.
      // For this demo, we'll just simulate loading metadata
      // and not persist actual audio blobs across reloads
      try {
        const parsed = JSON.parse(savedMemos);
        setMemos(parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp),
          // Mock blob/url for restored items since we can't store blobs in localStorage
          blob: new Blob(),
          url: ''
        })));
      } catch (e) {
        console.error('Failed to load memos', e);
      }
    }
  }, [contextId]);
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];
      mediaRecorderRef.current.ondataavailable = e => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: 'audio/webm'
        });
        const url = URL.createObjectURL(blob);
        const newMemo: VoiceMemo = {
          id: Date.now().toString(),
          blob,
          url,
          duration: recordingTime,
          timestamp: new Date(),
          [contextType === 'venue' ? 'venueId' : 'showId']: contextId,
          title: `Voice Note ${new Date().toLocaleTimeString()}`
        };
        setMemos(prev => {
          const updated = [newMemo, ...prev];
          // Save metadata
          localStorage.setItem(`voice_memos_${contextId}`, JSON.stringify(updated.map(m => ({
            ...m,
            blob: null,
            url: '' // Don't save URL
          }))));
          return updated;
        });
        setRecordingTime(0);
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
      // Start timer
      const startTime = Date.now();
      timerRef.current = setInterval(() => {
        setRecordingTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Could not access microphone. Please check permissions.');
    }
  };
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };
  const deleteMemo = (id: string) => {
    setMemos(prev => {
      const updated = prev.filter(m => m.id !== id);
      localStorage.setItem(`voice_memos_${contextId}`, JSON.stringify(updated.map(m => ({
        ...m,
        blob: null,
        url: ''
      }))));
      return updated;
    });
  };
  return {
    isRecording,
    recordingTime,
    memos,
    startRecording,
    stopRecording,
    deleteMemo
  };
}