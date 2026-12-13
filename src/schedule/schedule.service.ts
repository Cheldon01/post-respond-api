import { Injectable, NotFoundException } from '@nestjs/common';

export interface ClassSlot {
  time: string;
  subject: string;
}

export interface DaySchedule {
  dayEn: string;
  dayTh: string;
  timeRange: string;
  hasHomework: boolean;
  homeworkDetail: string | null;
  classes: ClassSlot[];
}

@Injectable()
export class ScheduleService {
  private schedule: DaySchedule[] = [
    {
      dayEn: 'monday',
      dayTh: 'จันทร์',
      timeRange: '09:00 - 12:00',
      hasHomework: true,
      homeworkDetail: 'แบบฝึกหัดวิชาคณิตศาสตร์',
      classes: [
        { time: '09:00 - 10:00', subject: 'คณิตศาสตร์' },
        { time: '10:00 - 11:00', subject: 'ฟิสิกส์' },
        { time: '11:00 - 12:00', subject: 'เขียนโปรแกรม' },
      ],
    },
    {
      dayEn: 'tuesday',
      dayTh: 'อังคาร',
      timeRange: '09:00 - 12:00',
      hasHomework: false,
      homeworkDetail: null,
      classes: [
        { time: '09:00 - 10:00', subject: 'โครงสร้างข้อมูล' },
        { time: '10:00 - 11:00', subject: 'ฐานข้อมูล' },
        { time: '11:00 - 12:00', subject: 'ภาษาอังกฤษ' },
      ],
    },
    {
      dayEn: 'wednesday',
      dayTh: 'พุธ',
      timeRange: '09:00 - 12:00',
      hasHomework: true,
      homeworkDetail: 'สรุป Lab เครือข่ายคอมพิวเตอร์',
      classes: [
        { time: '09:00 - 10:00', subject: 'เครือข่ายคอมพิวเตอร์' },
        { time: '10:00 - 11:00', subject: 'อัลกอริทึม' },
        { time: '11:00 - 12:00', subject: 'เว็บเทคโนโลยี' },
      ],
    },
    {
      dayEn: 'thursday',
      dayTh: 'พฤหัสบดี',
      timeRange: '09:00 - 12:00',
      hasHomework: false,
      homeworkDetail: null,
      classes: [
        { time: '09:00 - 10:00', subject: 'วิศวกรรมซอฟต์แวร์' },
        { time: '10:00 - 11:00', subject: 'ปัญญาประดิษฐ์' },
        { time: '11:00 - 12:00', subject: 'สถิติ' },
      ],
    },
    {
      dayEn: 'friday',
      dayTh: 'ศุกร์',
      timeRange: '09:00 - 12:00',
      hasHomework: true,
      homeworkDetail: 'วาดแผนภาพการวิเคราะห์ระบบ',
      classes: [
        { time: '09:00 - 10:00', subject: 'การวิเคราะห์ระบบ' },
        { time: '10:00 - 11:00', subject: 'ความปลอดภัยไซเบอร์' },
        { time: '11:00 - 12:00', subject: 'สัมมนา' },
      ],
    },
  ];

  private findDay(dayParam: string): DaySchedule {
    const normalized = decodeURIComponent(dayParam)
      .trim()
      .toLowerCase()
      .replace(/^วัน/, '');

    const found = this.schedule.find(
      (d) => d.dayEn === normalized || d.dayTh === normalized,
    );

    if (!found) {
      throw new NotFoundException(
        `ไม่พบข้อมูลวัน "${dayParam}" (ใช้ monday-friday หรือ จันทร์-ศุกร์)`,
      );
    }
    return found;
  }

  findAll() {
    return {
      status: 'ok',
      data: this.schedule,
    };
  }

  findByDay(day: string) {
    const target = this.findDay(day);
    return {
      status: 'ok',
      day: target.dayTh,
      timeRange: target.timeRange,
      hasHomework: target.hasHomework,
      homeworkSummary: target.hasHomework
        ? `มีการบ้าน: ${target.homeworkDetail}`
        : 'ไม่มีการบ้าน',
      classes: target.classes,
    };
  }

  randomizeHomework() {
    this.schedule = this.schedule.map((day) => {
      const randomBool = Math.random() >= 0.5;
      return {
        ...day,
        hasHomework: randomBool,
        homeworkDetail: randomBool
          ? `การบ้านสุ่มประจำวัน${day.dayTh}`
          : null,
      };
    });

    return {
      status: 'ok',
      message: 'สุ่มสถานะการบ้านของวันจันทร์-ศุกร์ใหม่แล้ว',
      data: this.schedule.map((d) => ({
        day: d.dayTh,
        timeRange: d.timeRange,
        hasHomework: d.hasHomework,
        homeworkDetail: d.homeworkDetail,
      })),
    };
  }
}