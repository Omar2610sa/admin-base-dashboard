import BreadCrumb from '@/components/BreadCrumb/BreadCrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import api from '@/APis/Axios';
import { Package } from 'lucide-react';
import { Form, Formik } from 'formik';
import type { FormikHelpers } from 'formik';
import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { SuccessAlert } from '@/components/Alerts/SuccessAlert';
import { UnSuccessAlert } from '@/components/Alerts/UnSuccessAlert';
import ActiveSwitcher from '@/components/ActiveSwitcher';
import MultilingualFields from '@/components/InputsFields/Multilingualfields';
import FormField from '@/components/InputsFields/Formfield';

type PackageFormValues = {
    ar: { name: string };
    en: { name: string };
    ku: { name: string };
    price: number;
    duration: number;
    is_active: boolean;
};

const validationSchema = Yup.object({
    ar: Yup.object({
        name: Yup.string().required('Name in Arabic is required'),
    }),
    en: Yup.object({
        name: Yup.string().required('Name in English is required'),
    }),
    ku: Yup.object({
        name: Yup.string().required('Name in Kurdish is required'),
    }),
    price: Yup.number()
        .typeError('Price must be a number')
        .min(0)
        .required('Price is required'),
    duration: Yup.number()
        .typeError('Duration must be a number')
        .min(0)
        .required('Duration is required'),
    is_active: Yup.boolean().required('Status is required'),
});

const AddPackages = () => {
    const navigate = useNavigate();

    const initialValues: PackageFormValues = {
        ar: { name: '' },
        en: { name: '' },
        ku: { name: '' },
        price: 0,
        duration: 0,
        is_active: true,
    };

    const handleSubmit = async (
        values: PackageFormValues,
        { setSubmitting }: FormikHelpers<PackageFormValues>
    ) => {
        try {
            setSubmitting(true);

            const formData = new FormData();
            formData.append('ar[name]', values.ar.name);
            formData.append('en[name]', values.en.name);
            formData.append('ku[name]', values.ku.name);
            formData.append('price', String(values.price));
            formData.append('duration', String(values.duration));
            formData.append('is_active', values.is_active ? '1' : '0');

            await api.post('/dashboard/admin/packages', formData);

            SuccessAlert('Package created successfully');
            navigate('/packages');
        } catch (error) {
            console.error('Error:', error);
            UnSuccessAlert({ title: `${error}` });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col gap-5">
            <BreadCrumb path="Packages" pathAdd="Add Package" icon={Package} />

            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ values, setFieldValue, isSubmitting, errors, touched }) => (
                    <Form>
                        <Card>
                            <CardHeader>
                                <CardTitle>Add New Package</CardTitle>
                            </CardHeader>

                            <CardContent className="flex flex-col gap-5">
                                {/* Multilingual Names */}
                                <MultilingualFields
                                    label="Name"
                                    fieldName="name"
                                    values={{
                                        ar: values.ar.name,
                                        en: values.en.name,
                                        ku: values.ku.name,
                                    }}
                                    errors={{
                                        ar: errors.ar?.name as string,
                                        en: errors.en?.name as string,
                                        ku: errors.ku?.name as string,
                                    }}
                                    touched={{
                                        ar: touched.ar?.name,
                                        en: touched.en?.name,
                                        ku: touched.ku?.name,
                                    }}
                                    onChange={(lang, value) => setFieldValue(`${lang}.name`, value)}
                                />

                                {/* Price & Duration */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <FormField
                                        label="Price"
                                        id="price"
                                        type="number"
                                        value={values.price}
                                        onChange={(value) => setFieldValue('price', value)}
                                        error={errors.price as string}
                                        touched={touched.price}
                                    />
                                    <FormField
                                        label="Duration (days)"
                                        id="duration"
                                        type="number"
                                        value={values.duration}
                                        onChange={(value) => setFieldValue('duration', value)}
                                        error={errors.duration as string}
                                        touched={touched.duration}
                                    />
                                </div>

                                {/* Status */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">Is Active</label>
                                        <ActiveSwitcher
                                            isChecked={values.is_active}
                                            onChange={(checked) => setFieldValue('is_active', checked)}
                                        />
                                    </div>
                                </div>
                            </CardContent>

                            <CardFooter className="flex justify-between">
                                <Button className="bg-sidebar-accent" type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Creating...' : 'Create Package'}
                                </Button>
                                <Button
                                    variant="destructive"
                                    type="button"
                                    disabled={isSubmitting}
                                    onClick={() => navigate('/packages')}
                                >
                                    Cancel
                                </Button>
                            </CardFooter>
                        </Card>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default AddPackages;