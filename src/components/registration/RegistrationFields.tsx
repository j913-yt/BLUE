import { MAINLAND_PHONE_LENGTH, normalizePhoneInput } from '../../utils/phone';
import { CAMPUS_OPTIONS, COURSE_OPTIONS } from './options';
import type { RegistrationFormData } from './types';

interface RegistrationFieldsProps {
  readonly form: RegistrationFormData;
  readonly onChange: (patch: Partial<RegistrationFormData>) => void;
}

export function RegistrationFields(props: RegistrationFieldsProps) {
  return (
    <>
      <TextField label="家长姓名 *" value={props.form.name} placeholder="请输入姓名" onChange={name => props.onChange({ name })} />
      <PhoneField phone={props.form.phone} onChange={phone => props.onChange({ phone })} />
      <div className="grid grid-cols-2 gap-4">
        <TextField label="孩子年龄" value={props.form.age} placeholder="例如: 5岁" onChange={age => props.onChange({ age })} />
        <OldStudentField value={props.form.isOldStudent} onChange={isOldStudent => props.onChange({ isOldStudent })} />
      </div>
      <CourseField course={props.form.course} onChange={course => props.onChange({ course })} />
      <CampusField campus={props.form.campus} onChange={campus => props.onChange({ campus })} />
    </>
  );
}

function TextField(props: {
  readonly label: string;
  readonly value: string;
  readonly placeholder: string;
  readonly onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">{props.label}</label>
      <input type="text" className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder={props.placeholder} value={props.value} onChange={event => props.onChange(event.target.value)} />
    </div>
  );
}

function PhoneField(props: {
  readonly phone: string;
  readonly onChange: (phone: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">手机号 *</label>
      <input type="tel" maxLength={MAINLAND_PHONE_LENGTH} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="请输入手机号" value={props.phone} onChange={event => props.onChange(normalizePhoneInput(event.target.value))} />
    </div>
  );
}

function OldStudentField(props: {
  readonly value: RegistrationFormData['isOldStudent'];
  readonly onChange: (value: RegistrationFormData['isOldStudent']) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">是否老学员</label>
      <select className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" value={props.value} onChange={event => props.onChange(event.target.value as RegistrationFormData['isOldStudent'])}>
        <option value="false">否，新生</option>
        <option value="true">是，老生</option>
      </select>
    </div>
  );
}

function CourseField(props: {
  readonly course: string;
  readonly onChange: (course: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">意向课程 *</label>
      <select className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" value={props.course} onChange={event => props.onChange(event.target.value)}>
        <option value="">请选择课程</option>
        {COURSE_OPTIONS.map(course => <option key={course} value={course}>{course}</option>)}
      </select>
    </div>
  );
}

function CampusField(props: {
  readonly campus: string;
  readonly onChange: (campus: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">所在校区</label>
      <select className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" value={props.campus} onChange={event => props.onChange(event.target.value)}>
        {CAMPUS_OPTIONS.map(campus => <option key={campus} value={campus}>{campus}</option>)}
      </select>
    </div>
  );
}
