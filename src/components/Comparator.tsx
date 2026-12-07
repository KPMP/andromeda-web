import { UncontrolledComparative } from "@vitessce/comparative";

const SNDataUrl = import.meta.env.VITE_SN_DATASET_URL;
const SCDataUrl = import.meta.env.VITE_SC_DATASET_URL;

export const ComparatorTool = () => {
    return (
        <div>
            <UncontrolledComparative
                singleNucleusDatasetUrl={SNDataUrl}
                singleCellDatasetUrl={SCDataUrl}
            />
        </div>
    )
}