import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser, updateUser, setAvatar } from '../app/slices/userSlice';
import SideBar from '../components/SideBar';
import { Pen, CircleUser, ImageUp, Phone, Briefcase, File } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher.jsx';
import { Link } from 'react-router-dom';
import 'react-phone-input-2/lib/style.css';
import PhoneInput from 'react-phone-input-2';

function Profile() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { data: user, status, error } = useSelector((state) => state.user);

  const [isUpdate, setIsUpdate] = useState(false);
  const [full_name, setFullName] = useState('');
  const [phone_number, setPhoneNumber] = useState('');
  const [position, setPosition] = useState('');
  const [avatar, setAvatarFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!user) {
      dispatch(fetchUser());
    }
  }, [dispatch, user]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    setAvatarFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const habdleUpdate = () => {
    setFullName(user.full_name);
    setPhoneNumber(user.phone_number);
    setPosition(user.position);
    setPreview(user.avatar ? `http://127.0.0.1:8000${user.avatar}` : null);
    setIsUpdate(!isUpdate);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('full_name', full_name || user.full_name);
    formData.append('phone_number', phone_number || user.phone_number);
    formData.append('position', position || user.position);
    if (avatar) {
      formData.append('avatar', avatar);
    }

    try {
      const result = await dispatch(updateUser(formData)).unwrap();
      setIsUpdate(false);
      dispatch(setAvatar(result.avatar));
    } catch (err) {
      console.error('Ошибка при обновлении профиля:', err);
    }
  };

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (status === 'failed') {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <SideBar />
      <div className="flex ml-[300px] bg-[#F9FAFB]">
        <div className="flex w-full flex-col p-[30px]">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-[30px] font-semibold">{t('Profile')}</p>
              <p className="text-[16px] text-[#4A5565]">{t('Manage your personal data')}</p>
            </div>
            <LanguageSwitcher />
          </div>

          {!isUpdate ? (
            <div className="flex flex-col p-[40px] w-full bg-white border-[1px] border-[#d0d0d0] rounded-[15px] mt-[25px]">
              <div className="flex">
                {user?.avatar && (
                  <img
                    className="rounded-full w-[150px] h-[150px] object-cover"
                    src={`http://127.0.0.1:8000${user?.avatar}`}
                    alt=""
                  />
                )}
                <div className="flex flex-col justify-center ml-[20px]">
                  <p className="text-black font-semibold text-[25px]">{user?.full_name}</p>
                  <span className="text-[20px] font-medium text-[#666666]">{user?.role}</span>
                </div>
              </div>

              <div>
                <div className="flex gap-7 mt-7">
                  <div className="relative w-[440px] mb-[17px]">
                    <label className="block w-[60px] ml-[14px] font-medium text-center bg-[#f4f4f4] rounded-t-[15px] text-[14px] leading-[23px]">
                      {t('Name')}
                    </label>
                    <input
                      type="text"
                      className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px]"
                      value={user?.full_name}
                      readOnly
                    />
                    <CircleUser className="w-[25px] h-[25px] text-[#A6ACB5] absolute left-[405px] top-1/2 z-10" />
                  </div>

                  <div className="relative w-[440px] mb-[17px]">
                    <label className="block w-[140px] ml-[14px] font-medium text-center bg-[#f4f4f4] rounded-t-[15px] text-[14px] leading-[23px]">
                      {t('Phone number')}
                    </label>
                    <input
                      type="text"
                      className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px]"
                      value={`+ ${user?.phone_number}`}
                      readOnly
                    />
                    <Phone className="w-[25px] h-[25px] text-[#A6ACB5] absolute left-[405px] top-1/2 z-10" />
                  </div>
                </div>

                <div className="flex gap-7 mt-3 items-center">
                  <div className="relative w-[440px] mb-[17px]">
                    <label className="block w-[80px] ml-[14px] font-medium text-center bg-[#f4f4f4] rounded-t-[15px] text-[14px] leading-[23px]">
                      {t('Position')}
                    </label>
                    <input
                      type="text"
                      className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px]"
                      value={user?.position || t("It's empty")}
                      readOnly
                    />
                    <Briefcase className="w-[25px] h-[25px] text-[#A6ACB5] absolute left-[405px] top-1/2 z-10" />
                  </div>

                  <button
                    onClick={habdleUpdate}
                    className="flex gap-3 justify-center items-center text-white rounded-[15px] p-4 h-[38px] bg-gradient-to-r from-[hsla(223,97%,55%,1)] to-[hsla(274,96%,53%,1)]"
                  >
                    <Pen className="w-5" />
                    {t('Update')}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col p-[40px] w-full bg-white border-[1px] border-[#d0d0d0] rounded-[15px] mt-[25px]"
            >
              <div className="flex">
                <div className="relative">
                  <img
                    src={preview || (`http://127.0.0.1:8000${user?.avatar}`)}
                    className="rounded-full w-[150px] h-[150px] object-cover"
                  />
                  <label
                    htmlFor="avatarInput"
                    className="
                      absolute bottom-2 right-2
                      w-[40px] h-[40px]
                      bg-white shadow-md rounded-full
                      flex items-center justify-center
                      cursor-pointer
                      hover:scale-110 transition
                    "
                  >
                    <ImageUp className="text-[#A6ACB5] w-5" />
                  </label>
                  <input
                    id="avatarInput"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                </div>

                <div className="flex flex-col justify-center ml-[20px]">
                  <p className="text-black font-semibold text-[25px]">{user?.full_name}</p>
                  <span className="text-[20px] font-medium text-[#666666]">{user?.role}</span>
                </div>
              </div>

              <div>
                <div className="flex gap-7 mt-7">
                  <div className="relative w-[440px] mb-[17px]">
                    <label className="block w-[60px] ml-[14px] font-medium text-center bg-[#f4f4f4] rounded-t-[15px] text-[14px] leading-[23px]">
                      {t('Name')}
                    </label>
                    <input
                      type="text"
                      className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px]"
                      value={full_name}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                    <CircleUser className="w-[25px] h-[25px] text-[#A6ACB5] absolute left-[405px] top-1/2 z-10" />
                  </div>

                  <div className="relative w-[440px] mb-[17px]">
                    <label className="block w-[140px] ml-[14px] font-medium text-center bg-[#f4f4f4] rounded-t-[15px] text-[14px] leading-[23px]">
                      {t('Phone number')}
                    </label>

                    <PhoneInput
                      country={"kz"}
                      value={phone_number}
                      onChange={(value) => setPhoneNumber(value)}
                      inputStyle={{
                        width: "100%",
                        height: "48px",
                        background: "#f4f4f4",
                        borderRadius: "8px",
                        fontSize: "14px",
                        paddingLeft: "50px",
                        border: "none",
                      }}
                      buttonStyle={{
                        border: "none",
                        background: "#f4f4f4",
                        borderRadius: "8px 0 0 8px",
                      }}
                      containerStyle={{
                        width: "100%",
                      }}
                    />

                    <Phone className="w-[25px] h-[25px] text-[#A6ACB5] absolute left-[405px] top-1/2 z-10" />
                  </div>
                </div>

                <div className="flex gap-7 mt-3 items-center">
                  <div className="relative w-[440px] mb-[17px]">
                    <label className="block w-[80px] ml-[14px] font-medium text-center bg-[#f4f4f4] rounded-t-[15px] text-[14px] leading-[23px]">
                      {t('Position')}
                    </label>
                    <input
                      type="text"
                      className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px]"
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                    />
                    <Briefcase className="w-[25px] h-[25px] text-[#A6ACB5] absolute left-[405px] top-1/2 z-10" />
                  </div>

                  <button
                    type="submit"
                    className="flex gap-3 justify-center items-center text-white rounded-[15px] p-4 h-[38px] bg-gradient-to-r from-[hsla(223,97%,55%,1)] to-[hsla(274,96%,53%,1)]"
                  >
                    <File className="w-5" />
                    {t('Save')}
                  </button>
                  <button
                    type="button"
                    onClick={habdleUpdate}
                    className="flex gap-3 justify-center items-center text-black rounded-[15px] p-4 h-[38px] border-[1px] border-[#A6ACB5]"
                  >
                    {t('Cancel')}
                  </button>
                </div>
              </div>
            </form>
          )}
          <div className='w-full bg-[#FFF5F0] p-[30px] rounded-[15px] mt-[20px] border-[1px] border-[#FFD6A7]'>
            <p className='text-[#A32A0C] text-[20px] font-semibold mb-[20px]'>{t('Security')}</p>
            <p className='text-[#CD3500] text-[17px] font-semibold mb-[20px]'>{t('Change the password')}</p>
            <Link to={'/request-reset'}>
              <button className='w-full text-center bg-white border-[1px] border-[#FFB86A] text-[#CB3B16] p-2 rounded-[15px]'>
                {t('Change the password')}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
