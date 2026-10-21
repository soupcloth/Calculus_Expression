import type { VisualizationInfo } from '../../types/visualization';
import { EpsilonDeltaViz } from './EpsilonDeltaViz';
import { SqueezeViz } from './SqueezeViz';
import { DiscontinuityViz } from './DiscontinuityViz';
import { IVTViz } from './IVTViz';
import { LimitInfinityViz } from './LimitInfinityViz';
import { SecantTangentViz } from './SecantTangentViz';
import { DerivativeGraphViz } from './DerivativeGraphViz';
import { DifferentiabilityViz } from './DifferentiabilityViz';
import { InverseDerivativeViz } from './InverseDerivativeViz';
import { ImplicitTangentViz } from './ImplicitTangentViz';
import { RelatedRatesViz } from './RelatedRatesViz';
import { ExtremeValuesViz } from './ExtremeValuesViz';
import { LinearSystem2DViz } from './LinearSystem2DViz';
import { RowReductionViz } from './RowReductionViz';
import { VectorCombinationViz } from './VectorCombinationViz';
import { LinearDependenceViz } from './LinearDependenceViz';
import { SolutionSet2DViz } from './SolutionSet2DViz';
import { LinearTransformationViz } from './LinearTransformationViz';
import { NetworkFlowViz } from './NetworkFlowViz';
import { MatrixVectorViz } from './MatrixVectorViz';
import { HyperbolicViz } from './HyperbolicViz';
import { MeanValueViz } from './MeanValueViz';
import { DerivativeTestViz } from './DerivativeTestViz';
import { LHospitalViz } from './LHospitalViz';
import { CurveSketchViz } from './CurveSketchViz';
import { NewtonViz } from './NewtonViz';
import { OptimizationViz } from './OptimizationViz';
import { RiemannViz } from './RiemannViz';

/** vizType → 컴포넌트 매핑. 새 시각화는 타입에 추가하고 여기에 case 를 더하면 된다. */
export function VizRenderer({ info, options }: { info: VisualizationInfo; options: Record<string, string> }) {
  switch (info.vizType) {
    case 'epsilon-delta':
      return <EpsilonDeltaViz info={info} options={options} />;
    case 'squeeze':
      return <SqueezeViz info={info} options={options} />;
    case 'discontinuity':
      return <DiscontinuityViz info={info} options={options} />;
    case 'ivt':
      return <IVTViz info={info} options={options} />;
    case 'limit-at-infinity':
      return <LimitInfinityViz info={info} options={options} />;
    case 'secant-tangent':
      return <SecantTangentViz info={info} options={options} />;
    case 'derivative-graph':
      return <DerivativeGraphViz info={info} options={options} />;
    case 'differentiability':
      return <DifferentiabilityViz info={info} options={options} />;
    case 'inverse-derivative':
      return <InverseDerivativeViz info={info} options={options} />;
    case 'implicit-tangent':
      return <ImplicitTangentViz info={info} options={options} />;
    case 'related-rates':
      return <RelatedRatesViz info={info} options={options} />;
    case 'extreme-values':
      return <ExtremeValuesViz info={info} options={options} />;
    case 'linear-system-2d':
      return <LinearSystem2DViz info={info} options={options} />;
    case 'row-reduction':
      return <RowReductionViz info={info} options={options} />;
    case 'vector-combination':
      return <VectorCombinationViz info={info} options={options} />;
    case 'linear-dependence':
      return <LinearDependenceViz info={info} options={options} />;
    case 'solution-set-2d':
      return <SolutionSet2DViz info={info} options={options} />;
    case 'linear-transformation':
      return <LinearTransformationViz info={info} options={options} />;
    case 'network-flow':
      return <NetworkFlowViz info={info} options={options} />;
    case 'matrix-vector':
      return <MatrixVectorViz info={info} options={options} />;
    case 'hyperbolic':
      return <HyperbolicViz info={info} options={options} />;
    case 'mean-value':
      return <MeanValueViz info={info} options={options} />;
    case 'derivative-test':
      return <DerivativeTestViz info={info} options={options} />;
    case 'lhospital':
      return <LHospitalViz info={info} options={options} />;
    case 'curve-sketch':
      return <CurveSketchViz info={info} options={options} />;
    case 'newton':
      return <NewtonViz info={info} options={options} />;
    case 'optimization':
      return <OptimizationViz info={info} options={options} />;
    case 'riemann':
      return <RiemannViz info={info} options={options} />;
    default: {
      const unhandled: never = info; // 새 vizType 을 추가하고 case 를 빠뜨리면 여기서 타입 에러
      throw new Error(`Unknown vizType: ${JSON.stringify(unhandled)}`);
    }
  }
}
