export const sourceOrigin = 'https://chiyun-landscape-portfolio.sam20131212.chatgpt.site';

export const assetPath = (relativePath) => `${import.meta.env?.BASE_URL ?? '/'}reference-assets/${relativePath}`;

export const assets = {
  foundationBoard: assetPath('work/canva/page-05.jpg'),
  foundationHanddrawn: assetPath('work/year1-handdrawn.jpg'),
  infiniteConcept: assetPath('work/canva/page-06.jpg'),
  infiniteLoop: assetPath('work/canva/page-07.jpg'),
  infiniteDetail: assetPath('work/canva/page-08.jpg'),
  infiniteAerial: assetPath('work/canva/page-09.jpg'),
  guoguangBoard: assetPath('work/canva/page-10.jpg'),
  windRender: assetPath('work/canva/wind-render.jpg'),
  windBoard: assetPath('work/canva/wind-board.jpg'),
  windClimate: assetPath('work/canva/wind-climate.jpg'),
  railVision: assetPath('work/canva/rail-vision.jpg'),
  railMasterplan: assetPath('work/canva/rail-masterplan.jpg'),
  railPlan: assetPath('work/rail-plan.jpg'),
  railDetail: assetPath('work/rail-detail.jpg'),
  railAxis: assetPath('work/rail-axis.jpg'),
  oldCityAerial: assetPath('work/old-city-orange-aerial.jpg'),
  oldCityAsean: assetPath('work/old-city-asean.png'),
  oldCityParking: assetPath('work/old-city-parking.jpg'),
  oldCityDetail: assetPath('work/old-city-detail.jpg'),
  oldCityGreenStreet: assetPath('work/old-city-green-street.jpg'),
  oldCityStrategy: assetPath('work/old-city-strategy.jpg'),
  oldCityPlan: assetPath('work/old-city-plan.jpg'),
  oldCityShowtime: assetPath('work/old-city-showtime.jpg'),
  competitionBoard: assetPath('work/canva/competition-board.jpg'),
  competitionProof: assetPath('work/competition-proof.png'),
};

export const assetSourcePaths = Object.fromEntries(
  Object.entries(assets).map(([key, path]) => [key, `${sourceOrigin}${path.replace('/reference-assets', '')}`]),
);
