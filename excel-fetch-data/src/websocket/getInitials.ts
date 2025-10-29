export const getInitials = (name: string): string => {
    if (!name || typeof name !== 'string') return 'N/A';

    const parts = name.split(' ');
    // ถ้ามีชื่อเดียว (เช่น "anonymous")
    if (parts.length === 1) {
        return parts[0].substring(0, 2).toUpperCase();
    }
    // ถ้ามีหลายส่วน (เช่น "ทดสอบ ระบบ")
    return (
        (parts[0].charAt(0) || '') + (parts[parts.length - 1].charAt(0) || '')
    ).toUpperCase();
};