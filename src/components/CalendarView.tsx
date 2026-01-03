import React, { useState, createElement, Component } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Download } from 'lucide-react';
import { Show } from '../data/mockShows';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
interface CalendarViewProps {
  shows: Show[];
  onShowClick: (show: Show) => void;
}
export function CalendarView({
  shows,
  onShowClick
}: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    return {
      daysInMonth,
      startingDayOfWeek,
      year,
      month
    };
  };
  const {
    daysInMonth,
    startingDayOfWeek,
    year,
    month
  } = getDaysInMonth(currentDate);
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  const getShowsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return shows.filter(show => show.date === dateStr);
  };
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const exportToICalendar = () => {
    const icsContent = shows.map(show => {
      const startDate = new Date(`${show.date}T${show.setTime}`);
      const endDate = new Date(startDate.getTime() + show.setLength * 60000);
      const formatDate = (date: Date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      };
      return `BEGIN:VEVENT
UID:${show.id}@opener.com
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(startDate)}
DTEND:${formatDate(endDate)}
SUMMARY:Opening for ${show.headliner} at ${show.venue}
LOCATION:${show.venue}, ${show.location}
DESCRIPTION:Load-in: ${show.loadInTime}\\nSoundcheck: ${show.soundCheckTime}\\nSet time: ${show.setTime}\\nSet length: ${show.setLength} min
STATUS:CONFIRMED
END:VEVENT`;
    }).join('\n');
    const ics = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Opener//Show Calendar//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
${icsContent}
END:VCALENDAR`;
    const blob = new Blob([ics], {
      type: 'text/calendar;charset=utf-8'
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'opener-shows.ics';
    link.click();
  };
  const addToGoogleCalendar = (show: Show) => {
    const startDate = new Date(`${show.date}T${show.setTime}`);
    const endDate = new Date(startDate.getTime() + show.setLength * 60000);
    const formatGoogleDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    const details = `Load-in: ${show.loadInTime}%0ASoundcheck: ${show.soundCheckTime}%0ASet time: ${show.setTime}%0ASet length: ${show.setLength} min`;
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Opening+for+${encodeURIComponent(show.headliner)}+at+${encodeURIComponent(show.venue)}&dates=${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}&details=${details}&location=${encodeURIComponent(show.venue + ', ' + show.location)}`;
    window.open(url, '_blank');
  };
  return <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
      {/* Calendar Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
            <CalendarIcon className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
            {monthNames[month]} {year}
          </h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={exportToICalendar} className="flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export iCal
            </Button>
            <Button variant="ghost" size="sm" onClick={previousMonth}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={nextMonth}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Day Names */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {dayNames.map(day => <div key={day} className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2">
              {day}
            </div>)}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {/* Empty cells for days before month starts */}
          {Array.from({
          length: startingDayOfWeek
        }).map((_, index) => <div key={`empty-${index}`} className="aspect-square" />)}

          {/* Days of the month */}
          {Array.from({
          length: daysInMonth
        }).map((_, index) => {
          const day = index + 1;
          const dayShows = getShowsForDay(day);
          const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
          return <div key={day} className={`aspect-square border rounded-lg p-2 ${isToday ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-700'} ${dayShows.length > 0 ? 'cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-600' : ''}`}>
                <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                  {day}
                </div>
                <div className="space-y-1">
                  {dayShows.map(show => <button key={show.id} onClick={() => onShowClick(show)} className="w-full text-left">
                      <div className="text-xs bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded px-1 py-0.5 truncate hover:bg-indigo-200 dark:hover:bg-indigo-900/60 transition-colors">
                        {show.setTime} - {show.venue}
                      </div>
                    </button>)}
                </div>
              </div>;
        })}
        </div>
      </div>

      {/* Upcoming Shows List */}
      {shows.length > 0 && <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">
            Upcoming Shows
          </h3>
          <div className="space-y-3">
            {shows.slice(0, 3).map(show => <button key={show.id} onClick={() => onShowClick(show)} className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-400 dark:hover:border-indigo-600 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left">
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-white">
                    {show.venue}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(show.date).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
              })}{' '}
                    • {show.setTime}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={show.status === 'confirmed' ? 'success' : 'secondary'}>
                    {show.status}
                  </Badge>
                  <Button variant="outline" size="sm" onClick={e => {
              e.stopPropagation();
              addToGoogleCalendar(show);
            }}>
                    Add to Google
                  </Button>
                </div>
              </button>)}
          </div>
        </div>}
    </div>;
}