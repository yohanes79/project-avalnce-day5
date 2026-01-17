import { BlockchainService } from './blockchain.service';
import { CreateBlockchainDto } from './dto/create-blockchain.dto';
import { UpdateBlockchainDto } from './dto/update-blockchain.dto';
export declare class BlockchainController {
    private readonly blockchainService;
    constructor(blockchainService: BlockchainService);
    create(createBlockchainDto: CreateBlockchainDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateBlockchainDto: UpdateBlockchainDto): string;
    remove(id: string): string;
}
