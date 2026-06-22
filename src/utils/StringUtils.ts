
export class StringUtils {
    static getRandomEmailId(): string {
        const random = Math.random().toString(36).substring(2, 8);
        return `automation_${random}@open.com`;
    }
}