import { post as hubspotCrmReview } from './hubspot-crm-review';
import { post as bestProjectManagementTools } from './best-project-management-tools';
import { post as emailMarketingComparison } from './email-marketing-comparison';

export type { BlogPost } from './hubspot-crm-review';

export const softwareReviewPosts = [
  hubspotCrmReview,
  bestProjectManagementTools,
  emailMarketingComparison,
];

export {
  hubspotCrmReview,
  bestProjectManagementTools,
  emailMarketingComparison,
};

export default softwareReviewPosts;
