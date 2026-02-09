type JobType = {
  id: number | string;
  name: string;
};
export const getJobTypes = (
  jobTypesConfig?: JobType[],
  job_types: Array<number | string> = []
): string => {
  if (!job_types.length || !jobTypesConfig?.length) {
    return '';
  }
  const getJobName = (id: number | string): string | undefined =>
    jobTypesConfig?.find(ele => ele.id == id)?.name;

  return job_types
    .map(i => getJobName(i))
    .filter(Boolean)
    .join(', ');
};
