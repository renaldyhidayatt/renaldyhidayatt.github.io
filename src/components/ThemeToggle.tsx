import { Palette, Check } from 'lucide-react';
import { useTheme, type Theme } from '@/hooks/use-theme';
import { useState, useRef, useEffect } from 'react';

const themes = [
    { value: 'light', label: 'Light', color: '#ffffff', border: '#e5e5e5' },
    { value: 'dark', label: 'Dark', color: '#1a1b26', border: '#414868' },
] as const;

const ThemeToggle = () => {
    const { theme, setTheme } = useTheme();
    const [open, setOpen] = useState(false);
    // Mount the list after hydration so server/client markup matches regardless
    // of the locally saved theme.
    const [mounted, setMounted] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        if (open) document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [open]);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(!open)}
                aria-label="Change theme"
                className="grid size-10 place-items-center border-2 border-ink bg-surface shadow-retro-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-retro active:translate-y-0 active:shadow-retro-sm"
            >
                <Palette className="h-5 w-5 text-foreground" />
            </button>
            <div
                className={`absolute right-0 z-50 mt-3 w-64 border-2 border-ink bg-surface shadow-retro transition-all duration-150 ${open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
                    }`}
            >
                {mounted && (
                    <ThemeList theme={theme} onSelect={setTheme} onClose={() => setOpen(false)} />
                )}
            </div>
        </div>
    );
};

const ThemeList = ({
    theme,
    onSelect,
    onClose,
}: {
    theme: string;
    onSelect: (v: Theme) => void;
    onClose: () => void;
}) => (
    <div className="max-h-[400px] overflow-y-auto p-2">
        <div className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            Select Theme
        </div>
        {themes.map((t) => (
            <button
                key={t.value}
                onClick={() => {
                    onSelect(t.value);
                    onClose();
                }}
                className={`mb-1 flex w-full items-center gap-3 border-2 px-3 py-2.5 text-left transition-all duration-150 ${theme === t.value
                    ? 'border-ink bg-accent-light text-foreground shadow-retro-sm'
                    : 'border-transparent hover:bg-accent-light'
                    }`}
            >
                <span
                    className="h-6 w-6 shrink-0 border-2 border-ink"
                    style={{ backgroundColor: t.color }}
                />
                <span className="flex-1 text-sm font-bold">{t.label}</span>
                {theme === t.value && <Check className="h-4 w-4" />}
            </button>
        ))}
    </div>
);

export default ThemeToggle;
