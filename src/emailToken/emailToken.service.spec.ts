import { Test, TestingModule } from '@nestjs/testing';
import { EmailTokenService } from './emailToken.service';

describe('EmailTokenService', () => {
  let service: EmailTokenService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmailTokenService],
    }).useMocker(() => ({})).compile();

    service = module.get<EmailTokenService>(EmailTokenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
