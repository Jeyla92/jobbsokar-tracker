import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// Våra egna versioner av Reduxs hooks, som känner till vår data.
// useAppSelector läser data ur storen.
// useAppDispatch skickar meddelanden till storen.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();