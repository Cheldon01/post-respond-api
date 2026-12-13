import { Controller, Get, Param, Post } from '@nestjs/common';
import { ScheduleService } from './schedule.service.js';

@Controller('schedule')
export class ScheduleController {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Get()
  getAll() {
    return this.scheduleService.findAll();
  }

  @Post('randomize-homework')
  randomizeHomework() {
    return this.scheduleService.randomizeHomework();
  }

  @Get(':day')
  getByDay(@Param('day') day: string) {
    return this.scheduleService.findByDay(day);
  }
}