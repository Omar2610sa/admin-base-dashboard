import { Form, Formik, type FormikHelpers } from "formik"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card"
import { FieldContent, FieldError, FieldLabel } from "../ui/field"
// import MediaUpload from "../media-upload/MediaUpload"

import { Button } from "../ui/button"
import { useNavigate } from "react-router-dom"
import { Input } from "../ui/input"
import * as Yup from 'yup';
import useFetch from "@/hooks/useFetch"
import Loading from "../Loading"
import api from "@/APis/Axios"
import { SuccessAlert } from "../Alerts/SuccessAlert"
import { UnSuccessAlert } from "../Alerts/UnSuccessAlert"
import { useTranslation } from "react-i18next"


// Type Profile
type Proflie = {
    id: number,
    full_name: string
    email: string
    phone: string
    phone_code: string
}

type ProfileEditFormValues = {
    full_name: string
    email: string
    phone: string
    phone_code: string
}


const validationSchema = Yup.object({
    full_name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    phone: Yup.string().min(9, 'Phone must be at least 9 digits').required('Phone is required'),
    phone_code: Yup.string().max(3, 'Phone must be 3 digits').required('Phone Code is required'),
})

const EditProfile = () => {
    const navigate = useNavigate();

    const {t} = useTranslation()

    const { data: profile, loading } = useFetch<Proflie>(
        `/dashboard/admin/profile`
    );
    console.log(profile)
    if (loading) return <Loading />;


    const initialValues: ProfileEditFormValues = {
        full_name: profile?.full_name ?? "",
        email: profile?.email ?? "",
        phone: profile?.phone ?? "",
        phone_code: profile?.phone_code ?? "",
    }

    const handleSubmit = async (
        values: ProfileEditFormValues,
        { setSubmitting }: FormikHelpers<ProfileEditFormValues>
    ) => {
        try {
            setSubmitting(true);
            // بدل FormData استخدم object عادي (ما فيش image)
            const payload = {
                full_name: values.full_name,
                email: values.email,
                phone: values.phone,
                phone_code: values.phone_code,
            };

            await api.put(`/dashboard/admin/profile/update`, payload);
            SuccessAlert('Profile updated successfully');
            navigate('/home');
            window.location.reload()
        } catch (error: any) {
            console.error('Error:', error.response?.data); 
            UnSuccessAlert({ title: error.response?.data?.message || `${error}` });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            enableReinitialize
            onSubmit={handleSubmit}
        >
            {({ values, setFieldValue, isSubmitting, errors, touched }) => (
                <Form>

                    <Card>
                        <CardHeader>
                            <CardTitle>{t('profile.editProfile')}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-5">
                            {/* <div>
                                <MediaUpload
                                    name="image"
                                    label=""
                                    disabled={isSubmitting}
                                    model=''
                                    attachmentType='image'
                                    uploadEndpoint='/general/attachments'
                                />
                                {touched.image && errors.image && (
                                    <FieldError
                                        errors={[{ message: String(errors.image) }]}
                                    />
                                )}
                            </div> */}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <FieldLabel>{t('profile.Name')}</FieldLabel>
                                    <FieldContent>
                                        <Input
                                            id="full_name"
                                            name="full_name"
                                            type="text"
                                            value={values.full_name}
                                            onChange={(e) => setFieldValue('full_name', e.target.value)}
                                        />
                                    </FieldContent>
                                    {touched.full_name && errors.full_name && (
                                        <FieldError
                                            errors={[{ message: errors.full_name }]}
                                        />
                                    )}
                                </div>

                                <div>
                                    <FieldLabel>{t('profile.Email')}</FieldLabel>
                                    <FieldContent>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={values.email}
                                            onChange={(e) => setFieldValue('email', e.target.value)}
                                        />
                                    </FieldContent>
                                    {touched.email && errors.email && (
                                        <FieldError
                                            errors={[{ message: errors.email }]}
                                        />
                                    )}
                                </div>
                            </div>

                            <div>
                                <FieldLabel>{t('profile.Phone')}</FieldLabel>
                                <FieldContent>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        value={values.phone}
                                        onChange={(e) => setFieldValue('phone', e.target.value)}
                                    />
                                </FieldContent>
                                {touched.phone && errors.phone && (
                                    <FieldError
                                        errors={[{ message: errors.phone }]}
                                    />
                                )}
                            </div>

                            <div>
                                <FieldLabel>{t('profile.phoneCode')}</FieldLabel>
                                <FieldContent>
                                    <Input
                                        id="phone_code"
                                        name="phone_code"
                                        type="tel"
                                        value={values.phone_code}
                                        onChange={(e) => setFieldValue('phone', e.target.value)}
                                    />
                                </FieldContent>
                                {touched.phone_code && errors.phone_code && (
                                    <FieldError
                                        errors={[{ message: errors.phone_code }]}
                                    />
                                )}
                            </div>
                        </CardContent>
                        <CardFooter className='flex justify-between'>
                            <Button className="bg-sidebar-accent" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? t('profile.saving') : t('profile.saveChanges')}
                            </Button>
                            <Button
                                variant='destructive'
                                type="button"
                                disabled={isSubmitting}
                                onClick={() => navigate("/home")}
                            >
                                {t('profile.cancel')}
                            </Button>
                        </CardFooter>
                    </Card>
                </Form>

            )}
        </Formik>
    )
}


export default EditProfile