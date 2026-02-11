import { useState, useCallback } from 'react';

/**
 * Custom hook for managing boolean state with toggle functionality
 * Provides a cleaner API than useState for boolean values
 * 
 * @param initialValue - Initial boolean value (default: false)
 * @returns [value, { toggle, setTrue, setFalse, setValue }]
 * 
 * @example
 * const [isOpen, { toggle, setTrue, setFalse }] = useToggle();
 * 
 * <Button onClick={toggle}>Toggle Modal</Button>
 * <Modal open={isOpen} onOpen={setTrue} onClose={setFalse} />
 */
export function useToggle(
    initialValue: boolean = false
): [boolean, {
    toggle: () => void;
    setTrue: () => void;
    setFalse: () => void;
    setValue: (value: boolean) => void;
}] {
    const [value, setValue] = useState(initialValue);

    const toggle = useCallback(() => {
        setValue((v) => !v);
    }, []);

    const setTrue = useCallback(() => {
        setValue(true);
    }, []);

    const setFalse = useCallback(() => {
        setValue(false);
    }, []);

    return [value, { toggle, setTrue, setFalse, setValue }];
}
