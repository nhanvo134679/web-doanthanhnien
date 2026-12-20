import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Kiểm tra trạng thái hoạt động của API' })
  check() {
    return {
      status: 'ok',
      service: 'web-doanthanhnien-backend',
      timestamp: new Date().toISOString(),
    };
  }
}
