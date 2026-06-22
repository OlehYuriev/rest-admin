import type { IEmployeeRole } from 'src/types/employee';

import { useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { CONFIG } from 'src/config-global';
import { fetchEmployeesRole } from 'src/api/employees';

import { LoadingScreen } from 'src/components/loading-screen';

import { AboutEmployeeRoleNewEditView } from 'src/sections/current-restaurant/about/view';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

const metadata = { title: `Редагувати посаду- ${CONFIG.appName}` };

export default function Page() {
  const { id = '' } = useParams();
  const router = useRouter();
  const [data, setData] = useState<IEmployeeRole | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  const params = useMemo(() => {
    const computedParams = {
      position: id,
    };

    return computedParams;
  }, [id]);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchEmployeesRole(params);
      const dynamicKey = Object.keys(response)[0];
      const roleObj: IEmployeeRole = {
        role: dynamicKey,
        ...response[dynamicKey],
      };
      setData(roleObj);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [params]);
  useScrollRestoration(loading);
  useEffect(() => {
    if (!user?.synced_with_poster) {
      router.push(paths.dashboard.about.employeeRole);
    }
    fetchData();
  }, [fetchData, router, user?.synced_with_poster]);

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      {loading ? <LoadingScreen /> : <AboutEmployeeRoleNewEditView currentData={data} />}
    </>
  );
}
