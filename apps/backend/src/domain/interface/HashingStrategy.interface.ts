export default interface HashingStrategy {
    hash(password: string): string;
    compare(password: string, hash: string): boolean;
}