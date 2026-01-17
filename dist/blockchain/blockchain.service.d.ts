import { CreateBlockchainDto } from './dto/create-blockchain.dto';
import { UpdateBlockchainDto } from './dto/update-blockchain.dto';
export declare class BlockchainService {
    create(createBlockchainDto: CreateBlockchainDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateBlockchainDto: UpdateBlockchainDto): string;
    remove(id: number): string;
}
