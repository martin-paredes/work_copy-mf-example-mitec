import { Component } from '@angular/core';
import { BmbHomeCardComponent, BmbTimestreamComponent, ITimelineEvent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';

@Component({
  selector: 'app-timestream',
  imports: [BmbTimestreamComponent, BmbHomeCardComponent],
  templateUrl: './timestream.component.html',
  styleUrl: './timestream.component.scss',
  standalone: true
})
export class TimestreamComponent {


  events: ITimelineEvent[] = [

    {
      "id": 99,
      "start": "2024-06-20",
      "end": "2024-06-20",
      "description": "In hac habitasse platea dictumst. Morbi vestibulum, velit id pretium iaculis, diam erat fermentum justo, nec condimentum neque sapien placerat ante. Nulla justo.\n\nAliquam quis turpis eget elit sodales scelerisque. Mauris sit amet eros. Suspendisse accumsan tortor quis turpis.",
      "short_description": "dolor vel est donec",
      "type": "pending",
      "related_to": [
        "task4"
      ],
      "decision": "adipiscing molestie hendrerit",
      "title": "Just Like Us",
      "image": "http://dummyimage.com/1000x1000.png/ff4444/ffffff",
      "picture_profile": "http://dummyimage.com/250x250.png/cc0000/ffffff",
      "user_first_name": "Lin",
      "user_last_name": "Keasy",
      "user_email": "lkeasy2q@fotki.com",
      "tags": [
        "eros",
        "suspendisse",
        "accumsan"
      ],
      "icon": "editor_choice"
    },
    {
      "id": 100,
      "start": "2025-07-12",
      "end": "2025-07-14",
      "description": "Praesent id massa id nisl venenatis lacinia. Aenean sit amet justo. Morbi ut odio.\n\nCras mi pede, malesuada in, imperdiet et, commodo vulputate, justo. In blandit ultrices enim. Lorem ipsum dolor sit amet, consectetuer adipiscing elit.",
      "short_description": "vivamus vestibulum sagittis sapien cum sociis natoque penatibus",
      "type": "done",
      "related_to": [
        "task1"
      ],
      "decision": "eu interdum eu",
      "title": "Armageddon",
      "image": "http://dummyimage.com/1000x1000.png/ff4444/ffffff",
      "picture_profile": "http://dummyimage.com/250x250.png/ff4444/ffffff",
      "user_first_name": "Kissiah",
      "user_last_name": "Veasey",
      "user_email": "kveasey2r@biglobe.ne.jp",
      "tags": [
        "tellus",
        "in",
        "sagittis"
      ],
      "icon": "change_circle"
    }
  ]

}
