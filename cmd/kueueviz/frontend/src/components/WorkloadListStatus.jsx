/*
Copyright The Kubernetes Authors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import { Link } from "react-router-dom";
import { WorkloadConditionType } from "../types";
import { getWorkloadStatus } from "../utils/workloadStatus";
import { getOutcomeCondition } from "../utils/workloadOutcome";

const WorkloadListStatus = ({ workload }) => {
  const status = getWorkloadStatus(workload);
  if (status !== "Pending" && status !== WorkloadConditionType.QuotaReserved) return status;

  const reason = getOutcomeCondition(workload)?.reason;
  if (!reason) return status;

  return (
    <>
      {reason !== status && `${status} · `}
      <Link to={`/workload/${workload.metadata.namespace}/${workload.metadata.name}`}>
        {reason}
      </Link>
    </>
  );
};

export default WorkloadListStatus;
