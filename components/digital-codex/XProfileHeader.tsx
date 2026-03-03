'use client';

import Image from 'next/image';

// Elon Musk 真实数据模拟
const PROFILE_DATA = {
  name: 'Elon Musk',
  handle: 'elonmusk',
  bio: 'CEO of X, Tesla, SpaceX & Neuralink. Mars & Cars, Chips & Ships.',
  location: 'Austin, Texas',
  joinDate: 'June 2009',
  following: 782,
  followers: '195.2M',
  // 太空背景图片
  bannerUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=300&fit=crop&auto=format',
};

export function XProfileHeader() {
  return (
    <div className="flex-shrink-0">
      {/* 封面图 - 太空背景 */}
      <div className="relative w-full h-[140px] bg-gray-800">
        <Image
          src={PROFILE_DATA.bannerUrl}
          alt="Profile Banner"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      </div>

      {/* 头像和基本信息 */}
      <div className="relative px-4 pb-3">
        {/* 头像 - 使用您上传的图片 */}
        <div className="absolute -top-14 left-4">
          <div className="relative w-28 h-28 rounded-full border-4 border-black overflow-hidden bg-gray-700">
            <Image
              src="/portraits/musk-avatar.png"
              alt={PROFILE_DATA.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* 关注按钮 - 右上角 */}
        <div className="flex justify-end pt-2">
          <button className="px-4 py-1.5 bg-white text-black font-bold text-sm rounded-full hover:bg-gray-200 transition-colors">
            Following
          </button>
        </div>

        {/* 用户信息 */}
        <div className="mt-10">
          {/* 名称和认证徽章 */}
          <div className="flex items-center gap-1">
            <h1 className="text-lg font-bold text-white">{PROFILE_DATA.name}</h1>
            {/* 金色认证徽章 */}
            <svg viewBox="0 0 22 22" className="w-5 h-5 text-yellow-400">
              <path
                fill="currentColor"
                d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"
              />
            </svg>
          </div>

          {/* Handle */}
          <p className="text-gray-500 text-sm">@{PROFILE_DATA.handle}</p>

          {/* Bio */}
          <p className="text-white text-sm mt-2 leading-relaxed">
            {PROFILE_DATA.bio}
          </p>

          {/* 位置和加入时间 */}
          <div className="flex items-center gap-4 mt-2 text-gray-500 text-sm">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              {PROFILE_DATA.location}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
              </svg>
              Joined {PROFILE_DATA.joinDate}
            </span>
          </div>

          {/* Following/Followers */}
          <div className="flex items-center gap-4 mt-2">
            <span className="text-sm">
              <span className="font-bold text-white">{PROFILE_DATA.following}</span>
              <span className="text-gray-500 ml-1">Following</span>
            </span>
            <span className="text-sm">
              <span className="font-bold text-white">{PROFILE_DATA.followers}</span>
              <span className="text-gray-500 ml-1">Followers</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}