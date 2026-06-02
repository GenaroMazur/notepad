export default interface HashingStrategy {
    hash(password: string): Promise<string>;

    compare(password: string, hash: string): Promise<boolean>;
}