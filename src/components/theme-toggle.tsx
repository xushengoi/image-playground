'use client';

import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import * as React from 'react';

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = resolvedTheme === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    const label = mounted ? `Switch to ${nextTheme} theme` : 'Toggle theme';

    return (
        <Button
            type='button'
            variant='outline'
            size='icon'
            aria-label={label}
            title={label}
            onClick={() => setTheme(nextTheme)}
            className='shrink-0'>
            {mounted && isDark ? <Sun className='h-4 w-4' /> : <Moon className='h-4 w-4' />}
        </Button>
    );
}
