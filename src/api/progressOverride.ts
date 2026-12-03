import { getAuthenticatedHttpClient, getSiteConfig } from '@openedx/frontend-base';

const getUrl = () =>
  `${getSiteConfig().lmsBaseUrl}/api/instructor_progress/v1/override/`;

export const fetchStudentProgress = async (email: string, courseId: string) => {
  const { data } = await getAuthenticatedHttpClient().get(getUrl(), {
    params: { email, course_id: courseId },
  });
  return data;
};

export const submitProgressOverride = async (payload: any) => {
  const { data } = await getAuthenticatedHttpClient().post(getUrl(), payload);
  return data;
};