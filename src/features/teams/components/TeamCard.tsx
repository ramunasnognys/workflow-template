import React, { useState, useCallback } from 'react';
import type { Team } from '../types';
import type { Personnel } from '@/features/personnel/types';
import { PencilIcon, TrashIcon, CheckIcon, XIcon } from '@/components/ui/Icons';

interface TeamCardProps {
    team: Team;
    personnel: Personnel[];
    currentDate: string;
    onUpdateName: (teamId: number, name: string) => void;
    onDelete: (teamId: number, teamName: string) => void;
    onTeamLeaderChange: (teamId: number, teamLeader: string | null) => void;
    onLocationChange: (teamId: number, location: string | null) => void;
    onJobCodeChange: (teamId: number, jobCode: string | null) => void;
}

export const TeamCard: React.FC<TeamCardProps> = ({
    team,
    personnel,
    currentDate,
    onUpdateName,
    onDelete,
    onTeamLeaderChange,
    onLocationChange,
    onJobCodeChange,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editingName, setEditingName] = useState('');
    const [teamLeader, setTeamLeader] = useState(team.teamLeader || '');
    const [showLeaderCustomInput, setShowLeaderCustomInput] = useState(false);
    const [location, setLocation] = useState(team.location || '');
    const [jobCode, setJobCode] = useState(team.jobCode || '');

    const handleStartEdit = useCallback(() => {
        setIsEditing(true);
        setEditingName(team.name);
    }, [team.name]);

    const handleSaveEdit = useCallback(() => {
        if (editingName.trim()) {
            onUpdateName(team.id, editingName.trim());
            setIsEditing(false);
        }
    }, [editingName, onUpdateName, team.id]);

    const handleCancelEdit = useCallback(() => {
        setIsEditing(false);
        setEditingName('');
    }, []);

    const handleTeamLeaderChange = useCallback((value: string) => {
        if (value === '__custom__') {
            setShowLeaderCustomInput(true);
            setTeamLeader('');
        } else {
            setShowLeaderCustomInput(false);
            setTeamLeader(value);
            onTeamLeaderChange(team.id, value || null);
        }
    }, [onTeamLeaderChange, team.id]);

    const handleCustomLeaderBlur = useCallback(() => {
        onTeamLeaderChange(team.id, teamLeader || null);
        if (!teamLeader) setShowLeaderCustomInput(false);
    }, [onTeamLeaderChange, team.id, teamLeader]);

    const handleLocationBlur = useCallback(() => {
        onLocationChange(team.id, location || null);
    }, [onLocationChange, team.id, location]);

    const handleJobCodeChange = useCallback((value: string) => {
        // Only allow digits, max 4 characters
        const sanitized = value.replace(/\D/g, '').slice(0, 4);
        setJobCode(sanitized);
    }, []);

    const handleJobCodeBlur = useCallback(() => {
        onJobCodeChange(team.id, jobCode || null);
    }, [onJobCodeChange, team.id, jobCode]);

    return (
        <div className="bg-dark-card p-4 rounded-lg shadow-md transition-all duration-200">
            {/* Header: Team Name + Edit/Delete */}
            <div className="flex items-center justify-between mb-2">
                {isEditing ? (
                    <div className="flex items-center gap-2 flex-1">
                        <input
                            type="text"
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            className="flex-1 bg-dark-surface border border-brand-yellow rounded px-2 py-1 text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                            autoFocus
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit();
                                if (e.key === 'Escape') handleCancelEdit();
                            }}
                        />
                        <button onClick={handleSaveEdit} className="p-1 rounded hover:bg-dark-surface transition-colors" aria-label="Save team name">
                            <CheckIcon className="w-5 h-5 text-green-500" />
                        </button>
                        <button onClick={handleCancelEdit} className="p-1 rounded hover:bg-dark-surface transition-colors" aria-label="Cancel editing">
                            <XIcon className="w-5 h-5 text-red-500" />
                        </button>
                    </div>
                ) : (
                    <>
                        <h3 className="font-bold text-xl text-brand-yellow">{team.name}</h3>
                        <div className="flex items-center gap-2">
                            <button onClick={handleStartEdit} className="p-1 rounded hover:bg-dark-surface transition-colors" aria-label="Edit team name">
                                <PencilIcon className="w-4 h-4 text-dark-text-secondary hover:text-brand-yellow" />
                            </button>
                            <button onClick={() => onDelete(team.id, team.name)} className="p-1 rounded hover:bg-dark-surface transition-colors" aria-label="Delete team">
                                <TrashIcon className="w-4 h-4 text-dark-text-secondary hover:text-red-500" />
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Current Date Display */}
            <div className="mb-3 text-sm text-dark-text-secondary">
                <span className="font-medium">Date:</span> {currentDate}
            </div>

            <div className="border-t border-gray-700 pt-3 space-y-3">
                {/* Team Leader Dropdown */}
                <div>
                    <label className="block text-xs font-medium text-dark-text-secondary mb-1">Team Leader:</label>
                    <select
                        value={showLeaderCustomInput ? '__custom__' : (teamLeader || '')}
                        onChange={(e) => handleTeamLeaderChange(e.target.value)}
                        className="w-full bg-dark-surface border border-gray-600 rounded px-3 py-2 text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-yellow min-h-[48px]"
                    >
                        <option value="">Select team leader</option>
                        {personnel.map(p => (
                            <option key={p.id} value={p.name}>{p.name} ({p.helmetColor})</option>
                        ))}
                        <option value="__custom__">+ Custom name</option>
                    </select>
                    {showLeaderCustomInput && (
                        <input
                            type="text"
                            value={teamLeader}
                            onChange={(e) => setTeamLeader(e.target.value)}
                            onBlur={handleCustomLeaderBlur}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    onTeamLeaderChange(team.id, teamLeader || null);
                                }
                            }}
                            placeholder="Enter team leader name..."
                            className="mt-2 w-full bg-dark-surface border border-brand-yellow rounded px-3 py-2 text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-yellow min-h-[48px]"
                            autoFocus
                        />
                    )}
                </div>

                {/* Location Input */}
                <div>
                    <label className="block text-xs font-medium text-dark-text-secondary mb-1">Location:</label>
                    <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        onBlur={handleLocationBlur}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleLocationBlur();
                            }
                        }}
                        placeholder="Enter work location..."
                        className="w-full bg-dark-surface border border-gray-600 rounded px-3 py-2 text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-yellow min-h-[48px]"
                    />
                </div>

                {/* Job Code Input (4-digit) */}
                <div>
                    <label className="block text-xs font-medium text-dark-text-secondary mb-1">Job Code:</label>
                    <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]{4}"
                        value={jobCode}
                        onChange={(e) => handleJobCodeChange(e.target.value)}
                        onBlur={handleJobCodeBlur}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleJobCodeBlur();
                            }
                        }}
                        placeholder="4-digit code"
                        maxLength={4}
                        className={`w-full bg-dark-surface border rounded px-3 py-2 text-sm text-dark-text focus:outline-none focus:ring-2 min-h-[48px] ${
                            jobCode && jobCode.length !== 4
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-600 focus:ring-brand-yellow'
                        }`}
                    />
                    {jobCode && jobCode.length > 0 && jobCode.length < 4 && (
                        <p className="text-xs text-red-500 mt-1">Job code must be 4 digits</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeamCard;
